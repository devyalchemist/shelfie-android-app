import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import ThemedView from "../../components/ThemedView";
import Spacer from "../../components/Spacer";
import ThemedText from "../../components/ThemedText";
import { Link } from "expo-router";
import { Colors } from "../../constants/colors";
import ThemedButton from "../../components/ThemedButton";

const Login = () => {
	function handleSubmit() {
		console.log("Logged In");
	}
	return (
		<ThemedView style={styles.container}>
			<Spacer />
			<ThemedText style={styles.title} title={true}>
				Login to your Account
			</ThemedText>
			<ThemedButton handlePress={handleSubmit}>Login</ThemedButton>
			<Spacer height={100} />
			<Link style={styles.link} href={"/register"}>
				<ThemedText style={{ textAlign: "center" }}>
					Register Instead
				</ThemedText>
			</Link>
		</ThemedView>
	);
};

export default Login;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
	},
	title: {
		fontSize: 18,
		textAlign: "center",
		marginBottom: 30,
	},
	link: {
		marginVertical: 10,
		borderBottomWidth: 1,
	},
});
