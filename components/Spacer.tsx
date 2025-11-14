import { View } from "react-native";
import { DimensionValue } from "react-native/types_generated/index";

const Spacer = ({
	width = "100%",
	height = 40,
}: {
	width?: DimensionValue;
	height?: number;
}) => {
	return <View style={{ width: width, height: height }} />;
};

export default Spacer;
