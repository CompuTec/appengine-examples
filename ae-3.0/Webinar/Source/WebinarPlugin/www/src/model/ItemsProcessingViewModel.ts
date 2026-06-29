import BaseViewModel from "computec/appengine/uicore/model/BaseViewModel";

export default class ItemsProcessingViewModel extends BaseViewModel {


	get ItemCodes(): string {
		return this.getValue("/ItemCodes");
	}
	set ItemCodes(value: string) {
		this.setValue("/ItemCodes", value);
	}
}