import { BASE_URL } from "@/shared/constants/url";
import { gql, GraphQLClient } from "graphql-request";

const client = new GraphQLClient(`${BASE_URL}/graphql`);

export async function fetchGraphQL<T>(
  query: string,
  variables?: Record<string, any>
): Promise<T> {
  return client.request<T>(query, variables);
}

export async function fetchPage<T>(uri: string, fields: string) {
  const query = gql`
    query GetPage($uri: String!) {
      pageBy(uri: $uri) {
        ${fields}
      }
    }
  `;

  const data = await fetchGraphQL<{ pageBy: T }>(query, {
    uri,
  });

  return data.pageBy;
}

export function fetchQuery<T>(
  query: string,
  variables?: Record<string, any>
) {
  return fetchGraphQL<T>(gql`${query}`, variables);
}