import UIComponent from "computec/appengine/uicore/UIComponent";

/**
 * @namespace webinarplugin
 */
export default class Component extends UIComponent {
	public static metadata = {
		manifest: "json"
	}
	public init() {
		super.init();
		this.initRouter();
		try {
			// this.attachSLOdataModel("odata/webinar/", "CustomModel");
		} catch (error) {
			console.error(error);
		}
	}
}