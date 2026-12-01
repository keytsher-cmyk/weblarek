import './scss/styles.scss';
import { Basket } from './components/Models/Basket';
import { Buyer } from './components/Models/Buyer';
import { Catalog } from './components/Models/Catalog';
import { WebLarekApi } from './components/WebLarekApi';
import { Api } from './components/base/Api';
import { API_URL } from './utils/constants';
import { apiProducts } from './utils/data';

const catalog = new Catalog();
const basket = new Basket();
const buyer = new Buyer();
const webLarekApi = new WebLarekApi(new Api(API_URL));
const [firstProduct, secondProduct, unavailableProduct] = apiProducts.items;

console.group('Каталог');
catalog.setProducts(apiProducts.items);
console.log('Список товаров из тестовых данных', catalog.getProducts());
console.log('Товар по идентификатору', catalog.getProduct(firstProduct.id));
catalog.setSelectedProduct(secondProduct);
console.log('Товар для подробного просмотра', catalog.getSelectedProduct());
console.groupEnd();

console.group('Корзина');
basket.addItem(firstProduct);
basket.addItem(secondProduct);
basket.addItem(firstProduct);
basket.addItem(unavailableProduct);
console.log('Товары после добавления с проверкой дубликата и товара без цены', basket.getItems());
console.log('Количество товаров', basket.getCount());
console.log('Общая стоимость', basket.getTotal());
console.log('Первый товар есть в корзине', basket.hasItem(firstProduct.id));
basket.removeItem(firstProduct);
console.log('Товары после удаления', basket.getItems());
basket.clear();
console.log('Товары после очистки', basket.getItems());
console.groupEnd();

console.group('Покупатель');
console.log('Ошибки при пустых полях', buyer.validate());
buyer.setData({ payment: 'card', address: 'ул. Примерная, 1' });
console.log('Ошибки после ввода адреса и выбора оплаты', buyer.validate());
buyer.setData({ email: 'buyer@example.com' });
buyer.setData({ phone: '+7 900 000-00-00' });
console.log('Заполненные данные', buyer.getData());
console.log('Ошибки после заполнения всех полей', buyer.validate());
buyer.clear();
console.log('Данные после очистки', buyer.getData());
console.groupEnd();

webLarekApi.getProducts()
    .then((response) => {
        catalog.setProducts(response.items);
        console.log('Каталог с сервера', catalog.getProducts());
    })
    .catch((error) => {
        console.error('Не удалось загрузить каталог с сервера', error);
    });
