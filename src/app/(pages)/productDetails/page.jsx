import React from 'react';
import ProductDetailsOne from '../../../../components/ProductDetails/ProductDetailsOne';
import ProductDetailsTwo from '../../../../components/ProductDetails/ProductDetailsTwo';
import ProductDetailThree from '../../../../components/ProductDetails/ProductDetailsThree';

const page = () => {
    return (
        <div>
            <ProductDetailsOne />
            <ProductDetailsTwo />
            <ProductDetailThree />
        </div>
    );
};

export default page;