export const PRODUCT_QUERY = `
    query GetProduct($id: ID!){
        product(id: $id) {
            id
            title
            handle
            description
            priceRange {
                minVariantPrice {
                amount
                currencyCode
                }
            }
            images(first: 10){
                edges{
                    node{
                        id
                        url
                        altText
                    }
                }
            }
            options {
                id
                name
                values
            }
            variants(first: 100) {
                edges {
                    node {
                        id
                        title
                        availableForSale
                        price {
                            amount
                            currencyCode
                        }
                        compareAtPrice {
                            amount
                            currencyCode
                        }
                        selectedOptions {
                            name
                            value
                        }
                        image {
                            id
                            url
                            altText
                        }
                    }
                }
            }
        }
    }
`;

