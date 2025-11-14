import { View, Text, useColorScheme } from "react-native";
import React from "react";
import { Stack, Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Colors } from "../../constants/colors";

const DashboardLayout = () => {
	const colorScheme = useColorScheme() || "light";
	const theme = Colors[colorScheme];
	return (
		<>
			{/* <Stack screenOptions={{ headerTitleAlign: "center" }} /> */}
			<Tabs
				screenOptions={{
					headerTitleAlign: "center",
					headerShown: false,
					tabBarStyle: {
						backgroundColor: theme.navBackground,
						paddingTop: 10,
						height: 90,
					},
					tabBarActiveTintColor: theme.iconColorFocused,
					tabBarInactiveTintColor: theme.iconColor,
				}}
			/>
		</>
	);
};

export default DashboardLayout;
