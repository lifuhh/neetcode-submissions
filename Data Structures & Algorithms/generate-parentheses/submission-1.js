class Solution {
	/**
	 * @param {number} n
	 * @return {string[]}
	 */
	generateParenthesis(n) {
		const closingCondition = n * 2;
		const output = [];
		const initStack = [['(', 1, 0]];
		let cycle = 0;
		let stackLen = initStack.length;

		while (stackLen > 0) {
			cycle += 1;
			console.log('NEW CYCLE: ' + cycle);
			const data = initStack.pop();
			console.log(data);
			const brackets = data[0];
			const openCount = data[1];
			const closeCount = data[2];

			if (brackets.length + 1 === closingCondition && openCount === n && closeCount === n - 1) {
				output.push(brackets + ')');
			} else if (openCount === n && closeCount < openCount) {
                initStack.push([brackets + ')', openCount, closeCount+1]);
            }
                else if (openCount === closeCount && openCount < n) {
				initStack.push([brackets + '(', openCount + 1, closeCount]);
			} else if (openCount > closeCount && openCount < n) {
				initStack.push([brackets + '(', openCount + 1, closeCount]);

				initStack.push([brackets + ')', openCount, closeCount + 1]);
				console.log('init stack: ');
				console.log(initStack);
			}
            stackLen = initStack.length;
		}
		return output;
	}
}