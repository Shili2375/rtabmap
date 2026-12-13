set(guilib_test_sources
	test_ucv2qt.cpp                     #utilite/UCv2Qt.h
)

add_executable(test_guilib ${guilib_test_sources})
target_link_libraries(test_guilib GTest::gtest_main rtabmap_gui)

add_test(NAME test_guilib COMMAND test_guilib)

# Run the private database UI helpers without initializing the mapping stack.
if(Qt6_FOUND)
	find_package(Qt6Test QUIET)
elseif(Qt5_FOUND)
	find_package(Qt5Test QUIET)
endif()
if(TARGET Qt6::Test OR TARGET Qt5::Test)
	add_executable(test_database_tools test_database_tools.cpp ../src/DatabaseTools.cpp ../src/DatabaseTools.h)
	set_target_properties(test_database_tools PROPERTIES AUTOMOC ON)
	target_include_directories(test_database_tools PRIVATE ../src)
	if(Qt6_FOUND)
		target_link_libraries(test_database_tools PRIVATE Qt6::Widgets Qt6::Test)
	else()
		target_link_libraries(test_database_tools PRIVATE Qt5::Widgets Qt5::Test)
	endif()
	add_test(NAME test_database_tools COMMAND test_database_tools)
	set_tests_properties(test_database_tools PROPERTIES ENVIRONMENT "QT_QPA_PLATFORM=offscreen")
endif()
