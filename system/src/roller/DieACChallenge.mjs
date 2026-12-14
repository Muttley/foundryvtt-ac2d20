export default class DieACChallenge extends foundry.dice.terms.Die {
	constructor(termData) {
		termData.faces = 6;
		super(termData);
	}

	static DENOMINATION = "s";

	/** @override */
	getResultLabel(result) {
		return {
			1: '<img width="32" height="auto" style="border-radius: 6px; margin: 2px;" src="systems/ac2d20/assets/dice/d1.webp" />',
			2: '<img width="32" height="auto" style="border-radius: 6px; margin: 2px;" src="systems/ac2d20/assets/dice/d2.webp" />',
			3: '<img width="32" height="auto" style="border-radius: 6px; margin: 2px;" src="systems/ac2d20/assets/dice/d3.webp" />',
			4: '<img width="32" height="auto" style="border-radius: 6px; margin: 2px;" src="systems/ac2d20/assets/dice/d4.webp" />',
			5: '<img width="32" height="auto" style="border-radius: 6px; margin: 2px;" src="systems/ac2d20/assets/dice/d5.webp" />',
			6: '<img width="32" height="auto" style="border-radius: 6px; margin: 2px;" src="systems/ac2d20/assets/dice/d6.webp" />',
		}[result.result];
	}

	static values = {
		1: 1,
		2: 2,
		3: 0,
		4: 0,
		5: 1,
		6: 1,
	};

	get total() {
		if (!this._evaluated) return null;
		return this.results.reduce((t, r) => {
			if (!r.active) return t;
			if (r.count !== undefined) return t + r.count;
			return t + DieACChallenge.getValue(r.result);
		}, 0);
	}

	/** @override */
	roll(options) {
		const roll = super.roll(options);
		roll.effect = roll.result === 5 || roll.result === 6;
		return roll;
	}

	get resultValues() {
		return this.results.map(result => {
			return DieACChallenge.getResultLabel(result.result);
		});
	}

	static getValue(dieSide) {
		return DieACChallenge.values[dieSide];
	}

}
