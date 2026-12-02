import SwiftUI

struct ScannerSettingsView: View {
    let onClose: () -> Void
    let onChange: () -> Void
    @StateObject private var preferences = ScannerPreferences()

    var body: some View {
        NavigationView {
            SettingsPage(file: "Root", title: localized("Settings"), preferences: preferences)
                .toolbar {
                    ToolbarItem(placement: .confirmationAction) {
                        Button(localized("Done"), action: onClose)
                    }
                }
        }
        .navigationViewStyle(.stack)
        .onChange(of: preferences.revision) { _ in onChange() }
    }
}

private final class ScannerPreferences: ObservableObject {
    @Published private(set) var revision = 0
    private let defaults = UserDefaults.standard

    func value(for row: SettingRow) -> Any? {
        guard let key = row.key else { return nil }
        return defaults.object(forKey: key) ?? row.data["DefaultValue"]
    }

    func set(_ value: Any, for row: SettingRow) {
        guard let key = row.key else { return }
        defaults.set(value, forKey: key)
        revision += 1
    }
}

private struct SettingRow: Identifiable {
    let id: Int
    let data: [String: Any]

    var type: String { data["Type"] as? String ?? "" }
    var key: String? { data["Key"] as? String }
    var title: String { data["Title"] as? String ?? "" }
    var footer: String { data["FooterText"] as? String ?? "" }
}

private struct SettingsPage: View {
    let title: String
    @ObservedObject var preferences: ScannerPreferences
    @State private var editing: SettingRow?
    private let table: String
    private let sections: [[SettingRow]]

    private static let chinese: Bundle? = {
        guard let resources = Bundle.main.resourceURL else { return nil }
        return Bundle(url: resources.appendingPathComponent("Settings.bundle/zh-Hans.lproj", isDirectory: true))
    }()

    init(file: String, title: String, preferences: ScannerPreferences) {
        self.title = title
        self.preferences = preferences
        let plist = scannerSettingsPlist(named: file)
        table = plist?["StringsTable"] as? String ?? file
        let rows = plist?["PreferenceSpecifiers"] as? [[String: Any]] ?? []
        var groups: [[SettingRow]] = []
        for (index, data) in rows.enumerated() {
            let row = SettingRow(id: index, data: data)
            if groups.isEmpty || row.type == "PSGroupSpecifier" { groups.append([]) }
            groups[groups.count - 1].append(row)
        }
        sections = groups
    }

    var body: some View {
        Form {
            ForEach(sections.indices, id: \.self) { index in
                let section = sections[index]
                let group = section.first?.type == "PSGroupSpecifier" ? section.first : nil
                let rows = group == nil ? section[...] : section.dropFirst()
                Section {
                    ForEach(rows) { row in control(row) }
                } header: {
                    if let group = group, !group.title.isEmpty { Text(translate(group.title)) }
                } footer: {
                    if let group = group, !group.footer.isEmpty { Text(translate(group.footer)) }
                }
            }
        }
        .navigationTitle(title)
        .navigationBarTitleDisplayMode(.inline)
        .sheet(item: $editing) { row in
            NumericSettingEditor(title: translate(row.title), initial: description(of: row)) {
                preferences.set($0, for: row)
            }
        }
    }

    @ViewBuilder private func control(_ row: SettingRow) -> some View {
        let title = translate(row.title)
        switch row.type {
        case "PSChildPaneSpecifier":
            if let file = row.data["File"] as? String {
                NavigationLink(title, destination: SettingsPage(file: file, title: title, preferences: preferences))
            }
        case "PSToggleSwitchSpecifier":
            Toggle(title, isOn: Binding(
                get: { preferences.value(for: row) as? Bool ?? false },
                set: { preferences.set($0, for: row) }
            ))
        case "PSMultiValueSpecifier":
            if let labels = row.data["Titles"] as? [String], let values = row.data["Values"] as? [NSObject],
               !values.isEmpty, labels.count == values.count {
                Picker(title, selection: Binding(
                    get: {
                        let current = preferences.value(for: row)
                        return values.firstIndex { $0.isEqual(current) }
                            ?? values.firstIndex { $0.isEqual(row.data["DefaultValue"]) } ?? 0
                    },
                    set: { preferences.set(values[$0], for: row) }
                )) {
                    ForEach(labels.indices, id: \.self) { index in
                        Text(translate(labels[index])).tag(index)
                    }
                }
                .pickerStyle(.menu)
            }
        case "PSTextFieldSpecifier":
            Button { editing = row } label: {
                valueRow(title, value: description(of: row))
            }
            .foregroundColor(.primary)
        case "PSTitleValueSpecifier":
            valueRow(title, value: translate(description(of: row)))
        default:
            EmptyView()
        }
    }

    private func description(of row: SettingRow) -> String {
        preferences.value(for: row).map { String(describing: $0) } ?? ""
    }

    private func valueRow(_ title: String, value: String) -> some View {
        HStack {
            Text(title)
            Spacer()
            Text(value).foregroundColor(.secondary)
        }
    }

    private func translate(_ key: String) -> String {
        Self.chinese?.localizedString(forKey: key, value: key, table: table) ?? key
    }
}

private struct NumericSettingEditor: View {
    let title: String
    let onSave: (String) -> Void
    @Environment(\.dismiss) private var dismiss
    @State private var value: String

    init(title: String, initial: String, onSave: @escaping (String) -> Void) {
        self.title = title
        self.onSave = onSave
        _value = State(initialValue: initial)
    }

    var body: some View {
        let input = value.trimmingCharacters(in: .whitespacesAndNewlines)
        let number = NumberFormatter().number(from: input)
        NavigationView {
            Form {
                TextField(title, text: $value)
                    .keyboardType(.numbersAndPunctuation)
            }
            .navigationTitle(title)
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button(localized("Cancel")) { dismiss() }
                }
                ToolbarItem(placement: .confirmationAction) {
                    Button(localized("Save")) {
                        onSave(input)
                        dismiss()
                    }
                    .disabled(number == nil || number?.doubleValue.isFinite != true)
                }
            }
        }
        .navigationViewStyle(.stack)
    }
}
