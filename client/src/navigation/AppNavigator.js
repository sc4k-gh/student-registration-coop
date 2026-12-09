
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';

import LandingPage from '../screens/landing_page';
import DashboardScreen from '../screens/dashboard_page';
import StudentPage from '../screens/student_page';
import TeachersPage from '../screens/teachers_page';
import TeacherForm from '../screens/teacher_form';
import SettingsPage from '../screens/settings_page';
import CoursesPage from '../screens/courses_page';
import RegistrationsPage from '../screens/registrations_page';
import RegistrationForm from '../screens/parent/registration_form';
import MyRegistrations from '../screens/parent/my_registrations';
import LoginPage from '../screens/auth/login_page';
import SignUpPage from '../screens/auth/signup_page';
import RequireAuth from '../auth/RequireAuth';
import TeacherStudentsPage from '../screens/teacher_students_page';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

function MainApp() {
    return (
        <Drawer.Navigator initialRouteName="Overview">
            <Drawer.Screen name="Overview" component={DashboardScreen} />
            <Drawer.Screen name="Students" component={StudentPage} />
            <Drawer.Screen name="Teachers" component={TeachersPage} />
            <Drawer.Screen name="Courses" component={CoursesPage} />
            <Drawer.Screen name="Registrations" component={RegistrationsPage} />
            <Drawer.Screen name="Settings" component={SettingsPage} />
        </Drawer.Navigator>
    );
}

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Landing"
                screenOptions={{ headerShown: false }}
            >
                <Stack.Screen name="Landing" component={LandingPage} />

                <Stack.Screen name="Dashboard">
                    {() => (
                        <RequireAuth role="admin">
                            <MainApp />
                        </RequireAuth>
                    )}
                </Stack.Screen>

                <Stack.Screen name="Registration">
                    {() => (
                        <RequireAuth role="parent">
                            <RegistrationForm />
                        </RequireAuth>
                    )}
                </Stack.Screen>

                <Stack.Screen
                    name="MyRegistrations"
                    options={{
                        headerShown: true,
                        title: 'My Registrations',
                    }}
                >
                    {() => (
                        <RequireAuth>
                            <MyRegistrations />
                        </RequireAuth>
                    )}
                </Stack.Screen>

                <Stack.Screen
                    name="TeacherForm"
                    options={{
                        headerShown: true,
                        title: 'Add Teacher',
                    }}
                >
                    {(props) => (
                        <RequireAuth role="admin">
                            <TeacherForm {...props} />
                        </RequireAuth>
                    )}
                </Stack.Screen>

                <Stack.Screen
                    name="TeacherStudents"
                    options={({ route }) => ({
                        headerShown: true,
                        title: route.params?.name
                            ? `${route.params.name}'s Students`
                            : 'Teacher Students',
                    })}
                >
                    {(props) => (
                        <RequireAuth role="admin">
                            <TeacherStudentsPage {...props} />
                        </RequireAuth>
                    )}
                </Stack.Screen>

                <Stack.Screen name="Login" component={LoginPage} />
                <Stack.Screen name="SignUp" component={SignUpPage} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
