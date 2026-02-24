export const PRODUCTS_QUERY = `
    query GetProducts($first: Int!, $after: String){
        products(first: $first, after: $after) {
            pageInfo{
                hasNextPage
                endCursor
            }
                edges {
                    node {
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
                        images(first:1){
                            edges{
                                node{
                                    url
                                    altText
                                }
                            }
                        }
                    }
                }
        }
    }
`;