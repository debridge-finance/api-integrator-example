import { z } from "zod";
import { DEBRIDGE_API } from "../../constants";
import { get } from "../http";

const cancelTxSchema = z.object({
  chainId: z.number().int().positive(),
  from: z.string().min(1),
  to: z.string().min(1),
  data: z.string().min(1),
  value: z.string().min(1),
  cancelBeneficiary: z.string().min(1),
});

/** Fetch the unsigned cancellation transaction for the order's destination chain. */
export async function getCancelOrderTx(orderId: string) {
  const url = `${DEBRIDGE_API}/dln/order/${encodeURIComponent(orderId)}/cancel-tx`;
  return cancelTxSchema.parse(await get(url));
}

export async function getOrderIdByTransactionHash(txHash: string) {
  const URL = `https://stats-api.dln.trade/api/Transaction/${txHash}/orderIds`;

  const response = await fetch(URL);
  
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `Failed to get orderId by transaction hash: ${response.statusText}. ${errorText}`,
    );
  }

  const data = await response.json();

  if (data.error) {
    throw new Error(`DeBridge API Error: ${data.error}`);
  }

  return data;
}

export async function getOrderStatusByOrderId(orderId: string) {
  const URL = `https://stats-api.dln.trade/api/Orders/${orderId}`

  const response = await fetch(URL);
  
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `Failed to get order status by orderId: ${response.statusText}. ${errorText}`,
    );
  }

  const data = await response.json();

  if (data.error) {
    throw new Error(`DeBridge API Error: ${data.error}`);
  }

  return data;
}
