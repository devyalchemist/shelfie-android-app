import { View, Text, useColorScheme } from "react-native";
import React, { ReactNode } from "react";
import { Colors } from "../constants/colors";

const ThemedText = ({
	title = false,
	style,
	children,
}: {
	title?: boolean;
	style?: {};
	children: ReactNode;
}) => {
	const colorScheme = useColorScheme() || "light";
	const theme = Colors[colorScheme];
	const textColor = title ? theme.title : theme.text;
	return (
		<>
			<Text style={[{ color: textColor }, style]}>{children} </Text>
		</>
	);
};

export default ThemedText;
