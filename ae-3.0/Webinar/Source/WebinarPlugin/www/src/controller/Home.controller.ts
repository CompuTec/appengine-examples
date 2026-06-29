import AEBaseController from "computec/appengine/uicore/plugin/BaseController";
import MessageToast from "sap/m/MessageToast";
import FormatterHelper from "computec/appengine/uicore/helpers/FormatterHelper";


/**
 * @namespace webinarplugin.controller
 */
export default class Home extends AEBaseController {
	onInit(): void {
		super.onInit();
		this.setPageName("homePageTitle");
		this.getRouter().getRoute("home").attachPatternMatched(this.onRouteMatched.bind(this), this);
		// alert("Welcome to the webinar plugin!");
	}

	onRouteMatched(): void {
		
	} 


	onTestPress() {
		const msg = FormatterHelper.getText("testButtonMsg", ['Test']);
		MessageToast.show(msg);
	}

	

	onGotoItemsPress() {
		this.navTo("items");
	}

}
