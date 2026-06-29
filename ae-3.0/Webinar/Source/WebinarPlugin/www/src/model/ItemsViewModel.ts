import BaseViewModel from "computec/appengine/uicore/model/BaseViewModel";

export default class ItemsViewModel extends BaseViewModel {


	constructor() {
		super();
		this.processItemsButtonEnabled = false;
	}

	get processItemsButtonEnabled(): boolean {
		return this.getValue("/processItemsButtonEnabled");
	}
	set processItemsButtonEnabled(value: boolean) {
		this.setValue("/processItemsButtonEnabled", value);
	}

	set itemCodes(value: string[]) {
		this.setValue("/itemCodes", value);
	}
	get itemCodes(): string[] {
		return this.getValue("/itemCodes");
	}

}