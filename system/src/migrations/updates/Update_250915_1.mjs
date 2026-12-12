import { ACUpdateBase } from "../ACUpdateBase.mjs";

export default class Update_250915_1 extends ACUpdateBase {
	static version = 250915.1;

	async updateItem(itemData, actorData) {
		if (itemData.type !== "spell") return;

		const updateData = {
			"system.costEx.value": itemData.system.cost ?? 1,
			"system.-=costEffects": null,
			"system.spellType": "",
		};

		const newEffects = {
			area: {
				rank: 0,
				value: false,
			},
			backlash_x: {
				rank: 1,
				value: false,
			},
			drain: {
				rank: 0,
				value: false,
			},
			intense: {
				rank: 0,
				value: false,
			},
			persistent_x: {
				rank: 1,
				value: false,
			},
			piercing_x: {
				rank: 1,
				value: false,
			},
			snare: {
				rank: 0,
				value: false,
			},
			stun: {
				rank: 0,
				value: false,
			},
			vicious: {
				rank: 0,
				value: false,
			},
		};

		const costEffects = (itemData.system.costEffects ?? "").split(",");
		const keys = Object.keys(newEffects);

		for (let effect of costEffects) {
			if (effect === "") continue;

			// let effectName = effect.toLowerCase().trim();
			let [effectName, value] = effect.toLowerCase().trim().split(/\s+/);
			ac2d20.log(`effectName "${effectName}", value "${value}"`);

			let foundEffect = false;
			let validValue = true;

			for (const key of keys) {
				const i18nEffectName =
					CONFIG.AC2D20.DAMAGE_EFFECTS[key].toLowerCase().trim();

				ac2d20.log(`key: "${key}":${i18nEffectName}`);

				if (i18nEffectName.startsWith(effectName)) {
					ac2d20.log(`Match: "${effectName}|${key}"`);
					newEffects[key].value = true;
					foundEffect = true;

					if (key.endsWith("_x")) {
						value = Number(value);
						if (value) {
							newEffects[key].rank = value;
						}
						else {
							validValue = false;
						}
					}

					break;
				}
			}

			if (!(foundEffect && validValue)) {
				const messageParts = [
					`Failed to migrate Cost Effect ('${effectName}') on spell ('${itemData.name}')`,
				];

				if (actorData) {
					messageParts.push(
						`belonging to Actor ('${actorData.name}')`
					);
				}

				ui.notifications.warn(
					messageParts.join(" "),
					{ permanent: true }
				);
			}
		}

		updateData["system.costEx.effect"] = newEffects;

		return updateData;
	}


}
