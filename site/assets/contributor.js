(() => {
	function validUsername(name){
		return(
			typeof name === "string" &&
			name.length >= 1 &&
			name.length <= 39 &&
			/^[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*$/.test(name)
		);
	}


	if (typeof document !== "undefined") {
		const form = document.getElementById("contributor-form");
		const input = document.getElementById("username");

		const params = new URLSearchParams(window.location.search);
		const username = params.get("u");

		if (validUsername(username)) {
			input.value = username;
		}

		form.addEventListener("submit", (event) => {
			if (!validUsername(input.value)) {
				event.preventDefault();
				input.setCustomValidity("Invalid GitHub username.");
				input.reportValidity();
			}
		});

		input.addEventListener("input", () => {
			input.setCustomValidity("");
		});
	}

	if (typeof module !== "undefined" && module.exports) {
		module.exports = { validUsername };
	}
})();