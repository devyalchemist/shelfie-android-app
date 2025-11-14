import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { GestureResponderEvent } from "react-native";
import { Colors } from "../constants/colors";

const ThemedButton = ({
	handlePress,
	children,
	...props
}: {
	handlePress: (event: GestureResponderEvent) => void;
	children: React.ReactNode;
}) => {
	return (
		<Pressable
			onPress={handlePress}
			style={({ pressed }) => [styles.btn, pressed && styles.pressed]}
			{...props}>
			<Text style={{ textAlign: "center", color: "#f2f2f2" }}>{children}</Text>
		</Pressable>
	);
};

export default ThemedButton;

const styles = StyleSheet.create({
	btn: {
		backgroundColor: Colors.primary,
		paddingVertical: 10,
		paddingHorizontal: 20,
		borderRadius: 5,
	},
	pressed: {
		opacity: 0.8,
	},
});
