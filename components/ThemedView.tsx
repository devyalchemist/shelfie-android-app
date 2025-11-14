import { View, useColorScheme } from "react-native";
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
		<View style={[style, { backgroundColor: theme.background }]} {...props}>
			{children}
		</View>
	);
};

export default ThemedView;
