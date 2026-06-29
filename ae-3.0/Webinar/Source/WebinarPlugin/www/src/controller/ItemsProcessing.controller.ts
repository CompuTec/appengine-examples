import BaseExtendedController from "computec/appengine/common/plugin/BaseExtendedController";
import { Route$PatternMatchedEvent } from "sap/ui/core/routing/Route";
import ItemsProcessingViewModel from "webinarplugin/model/ItemsProcessingViewModel";

export default class ItemsProcessing extends BaseExtendedController<ItemsProcessingViewModel> {

	onInit(): void {
		super.onInit();
		this.setPageName("itemsProcessingPageTitle");
		this.getRouter().getRoute("itemsProcessing").attachPatternMatched(this.onRouteMatched.bind(this), this);
	}

	createViewModel(): ItemsProcessingViewModel {
		return new ItemsProcessingViewModel();
	}

	onRouteMatched(event: Route$PatternMatchedEvent): void {
		const navArgs = event.getParameter("arguments") as { itemCodes: string };
		const itemCodes = navArgs.itemCodes;
		const viewModel = this.getViewModel();
		viewModel.ItemCodes = itemCodes;
	}
}