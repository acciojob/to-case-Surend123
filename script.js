function toCase(text) {
  // write your code here
	let lCase = text.LowerCase();
	let UCase = text.UpperCase();
	return lCase+'-'+UCase;
}

// DO not change the code below

const text = prompt("Enter text:");
alert(toCase(text));
