/*
 * 33. Kruskal's Algorithm
 * Description: Find the Minimum Spanning Tree by selecting edges in increasing order of weight without creating cycles.
 * Remember:
 * - Sort all edges by weight.
 * - Select the smallest edge.
 * - Check whether it creates a cycle.
 * - If no cycle, include it.
 * - Stop after selecting n-1 edges.
 */

#include <stdio.h>

struct Edge
{
    int u, v, w;
};

int parent[20];

int find(int x)
{
    while(parent[x] != x)
        x = parent[x];

    return x;
}

void sort(struct Edge e[], int m)
{
    int i, j;
    struct Edge temp;

    for(i = 0; i < m - 1; i++)
    {
        for(j = 0; j < m - 1 - i; j++)
        {
            if(e[j].w > e[j + 1].w)
            {
                temp = e[j];
                e[j] = e[j + 1];
                e[j + 1] = temp;
            }
        }
    }
}

int main()
{
    struct Edge e[200];
    int n, m, i, count = 0;
    int cost = 0, u, v;

    printf("Enter vertices and edges: ");
    scanf("%d%d", &n, &m);

    printf("Enter edges (u v weight):\n");

    for(i = 0; i < m; i++)
        scanf("%d%d%d", &e[i].u, &e[i].v, &e[i].w);

    for(i = 0; i < n; i++)
        parent[i] = i;

    sort(e, m);

    printf("MST Edges:\n");

    for(i = 0; i < m && count < n - 1; i++)
    {
        u = find(e[i].u);
        v = find(e[i].v);

        if(u != v)
        {
            printf("%d - %d = %d\n",
                   e[i].u, e[i].v, e[i].w);

            parent[u] = v;

            cost += e[i].w;
            count++;
        }
    }

    if(count != n - 1)
        printf("Graph is disconnected");
    else
        printf("Minimum Cost = %d", cost);

    return 0;
}
