'use server';
import { client } from "@/lib/shopify/serverClient";
import { PRODUCT_QUERY } from "@/lib/shopify/graphql/ProductQuery";
import { PRODUCTS_QUERY } from '@/lib/shopify/graphql/ProductsQuery';
import { Product } from "@/lib/types/product";


interface ProductEdge {
  node: Product;
}
export async function getProducts(): Promise<Product[]> {
  const { data, errors } = await client.request(PRODUCTS_QUERY, {
    variables: {
      first: 20,
      after: null,
    },
  });
    if (errors) {
      console.error(errors);
      return [];
    }
  return data?.products?.edges.map((edge: ProductEdge) => edge.node) ?? [];
}

export async function fetchProduct(productId: string): Promise<Product | null> {
  const { data, errors } = await client.request(PRODUCT_QUERY, {
    variables: { id: productId },
  });

  if (errors) {
    console.error(errors);
    return null;
  }

  return data?.product ?? null;
}

const PRODUCT_BY_HANDLE_QUERY = `
  query GetProductByHandle($handle: String!) {
    productByHandle(handle: $handle) {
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
      images(first: 10) {
        edges {
          node {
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

export async function fetchProductByHandle(handle: string): Promise<Product | null> {
  const { data, errors } = await client.request(PRODUCT_BY_HANDLE_QUERY, {
    variables: { handle },
  });

  if (errors) {
    console.error(errors);
    return null;
  }

  return data?.productByHandle ?? null;
}

