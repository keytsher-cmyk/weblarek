import type { IApi, ICatalogResponse, IOrderRequest, IOrderResponse } from '../types';

const productEndpoint = '/product/';
const orderEndpoint = '/order/';

export class WebLarekApi {
    private api: IApi;

    constructor(api: IApi) {
        this.api = api;
    }

    getProducts(): Promise<ICatalogResponse> {
        return this.api.get<ICatalogResponse>(productEndpoint);
    }

    sendOrder(order: IOrderRequest): Promise<IOrderResponse> {
        return this.api.post<IOrderResponse>(orderEndpoint, order);
    }
}
