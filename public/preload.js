const fs = require("fs");
const path = require("path");

const {contextBridge} = require("electron");

const readFileContent = () => {
	const result = fs.readFileSync(
		path.resolve(__dirname, "info.txt"),
		"utf-8"
	);

	return result;
};

const writeFile = (data) => {
	const filePath = "C:/Users/Public/Documents";

	return fs.writeFileSync(path.resolve(filePath, "info.txt"), data, {
		flag: "a+",
	});
};

contextBridge.exposeInMainWorld("api", {readFileContent, writeFile});
