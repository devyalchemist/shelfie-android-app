import { View, Text, Image, useColorScheme } from "react-native";
import React from "react";
import DarkLogo from "../assets/img/logo_dark.png";
import LightLogo from "../assets/img/logo_light.png";

const ThemedLogo = ({ ...props }) => {
	const theme = useColorScheme() || "light";

	return (
		<>
			<Image source={theme === "light" ? LightLogo : DarkLogo} {...props} />
		</>
	);
};

export default ThemedLogo;
