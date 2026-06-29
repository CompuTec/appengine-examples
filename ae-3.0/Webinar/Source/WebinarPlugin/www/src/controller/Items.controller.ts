import BaseExtendedController from "computec/appengine/common/plugin/BaseExtendedController";
import { ListBase$SelectionChangeEvent } from "sap/m/ListBase";
import ItemsViewModel from "webinarplugin/model/ItemsViewModel";
import ODataHelper from "computec/appengine/uicore/helpers/ODataHelper";
import { SearchField$SearchEvent } from "sap/m/SearchField";
import Filter from "sap/ui/model/Filter";
import FilterHelper from "computec/appengine/common/helpers/FilterHelper";
import ODataListBinding from "sap/ui/model/odata/v4/ODataListBinding";

export default class Items extends BaseExtendedController<ItemsViewModel> {
	onInit(): void {
		super.onInit();
		this.setPageName("itemsPageTitle");
	}

	private getTableBinding() {
		return this.byId("itemsTable").getBinding("items") as ODataListBinding;
	}

	createViewModel(): ItemsViewModel {
		return new ItemsViewModel();
	}

	onProcessItemsPress() {
		const selectedItemsCodes = this.getViewModel().itemCodes;
		const itemCodesParam = selectedItemsCodes.join(",");
		this.navTo("itemsProcessing", { itemCodes: itemCodesParam });
	}

	onSelectionChange(event: ListBase$SelectionChangeEvent) {
		const table = event.getSource();
		const selectedItems = table.getSelectedItems();
		const viewModel = this.getViewModel();
		viewModel.processItemsButtonEnabled = selectedItems.length > 0;
		viewModel.itemCodes = selectedItems.map(
			(item) => ODataHelper.getObject<{ ItemCode: string }>(item).ItemCode,
		);
	}
	onSearch(event: SearchField$SearchEvent) {
		const query = event.getParameter('query');

		const filterItemCode = new Filter({
			path: "ItemCode",
			operator: "Contains",
			value1: query,	
		})
		const filterName = new Filter({
			path: "ItemName",
			operator: "Contains",
			value1: query,	
		})

		const filter = new Filter({
			filters: [filterItemCode, filterName],
			and: false,
		});

		const filterString = FilterHelper.getODataFilterExpression(filter);
		this.getTableBinding().changeParameters({
			$filter: filterString,
		});
	}
}
