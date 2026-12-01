import type { BuyerErrors, IBuyer, TPayment } from '../../types';

export class Buyer {
    private payment: TPayment = '';
    private address = '';
    private email = '';
    private phone = '';

    setData(data: Partial<IBuyer>): void {
        this.payment = data.payment ?? this.payment;
        this.address = data.address ?? this.address;
        this.email = data.email ?? this.email;
        this.phone = data.phone ?? this.phone;
    }

    getData(): IBuyer {
        return {
            payment: this.payment,
            address: this.address,
            email: this.email,
            phone: this.phone,
        };
    }

    clear(): void {
        this.setData({ payment: '', address: '', email: '', phone: '' });
    }

    validate(): BuyerErrors {
        const errors: BuyerErrors = {};

        if (!this.payment) {
            errors.payment = 'Выберите способ оплаты';
        }
        if (!this.address.trim()) {
            errors.address = 'Укажите адрес';
        }
        if (!this.email.trim()) {
            errors.email = 'Укажите электронную почту';
        }
        if (!this.phone.trim()) {
            errors.phone = 'Укажите номер телефона';
        }

        return errors;
    }
}
