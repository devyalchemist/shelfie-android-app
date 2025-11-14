import { Image, StyleSheet, Text, View } from "react-native";
import React from "react";

import ThemedView from "../components/ThemedView";
import ThemedLogo from "../components/ThemedLogo";
import Spacer from "../components/Spacer";
import ThemedText from "../components/ThemedText";
import { Link } from "expo-router";

const Home = () => {
	return (
		<ThemedView style={styles.container}>
			<ThemedLogo />
			<Spacer height={20} />
			<ThemedText title={true} style={styles.title}>
				The Number 1
			</ThemedText>
			<Spacer height={10} />
			<ThemedText>Reading List app</ThemedText>
			<Spacer height={20} />
			<Link style={styles.link} href={"/login"}>
				<ThemedText>Login page</ThemedText>
			</Link>

			<Link style={styles.link} href={"/register"}>
				<ThemedText>Register page</ThemedText>
			</Link>
			<Link style={styles.link} href={"/profile"}>
				<ThemedText>Profile page</ThemedText>
			</Link>
		</ThemedView>
	);
};

export default Home;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
	},
	title: {
		fontWeight: "bold",
		fontSize: 18,
	},
	link: {
		marginVertical: 10,
		borderBottomWidth: 1,
	},
	img: {
		marginVertical: 20,
	},
	card: {
		backgroundColor: "#eee",
		padding: 20,
		borderRadius: 5,
		boxShadow: "4px 4px rgba(0,0,0,0.1)",
	},
});
