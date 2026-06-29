/**
 * Import necessary modules and classes from the WebClient UI API TypeScript SDK.
 */

import { SDKEnv } from "sbo/ui/core/SDKEnv";
import Event from "sbo/ui/base/Event";
import { MessageBoxAction, MessageBoxType } from "sbo/m/MessageBox";
import Controller from "sbo/ui/core/mvc/Controller";
import { StringJoin } from "./utility";
import MyData from "../model/models";

/**
* This controller is to handle view events and interactions for the view layout defined in `layout/SalesOrder.layout.json`.
*/
export default class SalesOrder implements Controller {

	/**
	  * Event handler when initializing the current view.
	  * @param {SDKEnv} oEnv the current sdk environment
	  * @param {Event} oEvent the view init event
	  */
	public async onInit(oEnv: SDKEnv, oEvent: Event): Promise<void> {
		console.log("OnInit invoked");
	}
	/**
	 * Event handler when loading data to the current view. It is asynchronously triggered after onInit.
	 * @param {SDKEnv} oEnv the current sdk environment
	 * @param {Event} oEvent the view dataLoad event
	 */
	public async onDataLoad(oEnv: SDKEnv, oEvent: Event): Promise<void> {
		console.log("onDataLoad invoked");
	}

	/**
	 * Event handler when exiting from the current view.
	 * @param {SDKEnv} oEnv the current sdk environment
	 * @param {Event} oEvent the view exit event
	 */
	public async onExit(oEnv: SDKEnv, oEvent: Event): Promise<void> {
		console.log("onExit invoked");
	}

	private async _openLink(oEnv: SDKEnv, items: string) {
		try {
			const pluginId = `&/webinarplugin`;
			const path = encodeURIComponent(encodeURIComponent(`itemsProcessing/${items}`));
			const pluginDefaultPath = `,${path}`;

			const pluginName = "Webinar Plugin";
			let pluginPath = `${pluginId}${pluginDefaultPath}`;
			///webinarplugin,home/WebinarPlugin%20Name
			await oEnv.open(`#webclient-CompuTecWebClientStart-CompuTecWebClientStart${pluginPath}/${pluginName}`);
		} catch (error) {
			console.error("Error opening link:", error);
		}
	}

	/**
	 * Event handler on clicking the customized button.
	 * @param {SDKEnv} oEnv the current sdk environment
	 * @param {Event} oEvent the button click event
	 */
	public async onButtonClick(oEnv: SDKEnv, oEvent: Event): Promise<void> {
		const oView = await oEnv.ActiveView();
		await oView.showBusy();
		const table = await oView.Grid("wScf8XyBZ9fDKRjV61t5rM");
		const selectedIndices = await table.getSelectedIndices();
		const data = (await oView.getCustomizedData("")) as any;
		const lines = data?.RDR1 as any[];
		const selectedLines = selectedIndices.map((index) => lines[index]);
		const selectedItems = selectedLines.map((line) => line.ItemCode);
		const itemsString = StringJoin(selectedItems, ",");
		await this._openLink(oEnv, itemsString);
		await oView.hideBusy();
	}
}

