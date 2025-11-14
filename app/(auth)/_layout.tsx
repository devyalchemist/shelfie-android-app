import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Colors } from "../../constants/colors";
import { useColorScheme } from "react-native";

const AuthLayout = () => {
	const colorScheme = useColorScheme() ?? "light";
	const theme = Colors[colorScheme];
	return (
		<>
			<StatusBar style={"auto"} />
			<Stack
				screenOptions={{
					headerShown: false,
					animation: "none",
					headerStyle: { backgroundColor: theme.navBackground },
					headerTintColor: theme.title,
				}}
			/>
		</>
	);
};

export default AuthLayout;
