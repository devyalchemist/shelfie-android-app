import { View, useColorScheme } from "react-native";
import React, { ReactNode } from "react";
import { Colors } from "../constants/colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ThemedView = ({
	safe,
	style,
	children,
	...props
}: {
	safe?: boolean;
	style: {};
	children: ReactNode;
}) => {
	const colorScheme = useColorScheme() || "light";
	const theme = Colors[colorScheme];
	const inset = useSafeAreaInsets();
	return safe ? (
		<View
			style={[
				style,
				{
					backgroundColor: theme.background,
					paddingTop: inset.top,
					paddingBottom: inset.bottom,
				},
			]}
			{...props}>
			{children}
		</View>
	) : (
		<View style={[style, { backgroundColor: theme.background }]} {...props}>
			{children}
		</View>
	);
};

export default ThemedView;
