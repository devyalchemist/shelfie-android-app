import { StyleSheet, useColorScheme, View } from "react-native";
import React from "react";
import { Link, Slot, Stack } from "expo-router";
import { Colors } from "../constants/colors";
import { StatusBar } from "expo-status-bar";

const RootLayout = () => {
	const colorScheme = useColorScheme() ?? "light";
	const theme = Colors[colorScheme];
	return (
		<>
			<StatusBar style="auto" />
			<Stack
				screenOptions={{
					headerStyle: { backgroundColor: theme.navBackground },
					headerTintColor: theme.title,
				}}>
				<Stack.Screen
					name="index"
					options={{ title: "Home", headerShown: false }}
				/>
				<Stack.Screen
					name="(auth)"
					options={{ title: "Auth", headerShown: false }}
				/>
				<Stack.Screen
					name="(dashboard)"
					options={{ title: "Dashboard", headerShown: false }}
				/>
			</Stack>
		</>
	);
};

export default RootLayout;

const styles = StyleSheet.create({
	link: {
		borderBottomWidth: 1,
	},
});
