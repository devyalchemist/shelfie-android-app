import { StyleSheet, Text, View } from "react-native";
import React from "react";
import ThemedView from "../../components/ThemedView";
import Spacer from "../../components/Spacer";
import ThemedText from "../../components/ThemedText";
import { Link } from "expo-router";
import ThemedButton from "../../components/ThemedButton";

const Register = () => {
	function handleSubmit() {
		console.log("Registered");
	}

	return (
		<ThemedView style={styles.container}>
			<Spacer />
			<ThemedText style={styles.title} title={true}>
				Register for an Account
			</ThemedText>
			<ThemedButton handlePress={handleSubmit}>Register</ThemedButton>
			<Spacer height={100} />
			<Link style={styles.link} href={"/login"}>
				<ThemedText style={{ textAlign: "center" }}>Login Instead</ThemedText>
			</Link>
		</ThemedView>
	);
};

export default Register;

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
