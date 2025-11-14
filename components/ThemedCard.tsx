import { StyleSheet, View, useColorScheme } from "react-native";
import React, { ReactNode } from "react";
import { Colors } from "../constants/colors";

const ThemedView = ({
	style,
	children,
	...props
}: {
	style: {};
	children: ReactNode;
}) => {
	const colorScheme = useColorScheme() || "light";
	const theme = Colors[colorScheme];
	return (
		<View
			style={[{ backgroundColor: theme.uiBackground }, styles.card, style]}
			{...props}>
			{children}
		</View>
	);
};

const styles = StyleSheet.create({
	card: {
		borderRadius: 5,
		padding: 20,
	},
});

export default ThemedView;
