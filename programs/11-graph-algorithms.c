/* ==================== 32. Dijkstra's Algorithm ==================== */
/*
 * Description: Find the shortest distance from a source vertex to every other vertex in a weighted graph.
 * Remember:
 * - dist[] stores shortest distances.
 * - visited[] tracks processed vertices.
 * - Always select the unvisited vertex with minimum distance.
 * - Dijkstra does not work correctly with negative-weight edges.
 */

#include <stdio.h>

#define INF 9999

int main()
{
    int a[20][20], dist[20], visited[20] = {0};
    int n, source, i, j, count;
    int min, u;

    printf("Enter number of vertices: ");
    scanf("%d", &n);

    printf("Enter weighted adjacency matrix (0 for no edge):\n");

    for(i = 0; i < n; i++)
    {
        for(j = 0; j < n; j++)
        {
            scanf("%d", &a[i][j]);

            if(i != j && a[i][j] == 0)
                a[i][j] = INF;
        }
    }

    printf("Enter source vertex: ");
    scanf("%d", &source);

    if(source < 0 || source >= n)
    {
        printf("Invalid source");
        return 0;
    }

    for(i = 0; i < n; i++)
        dist[i] = INF;

    dist[source] = 0;

    for(count = 0; count < n - 1; count++)
    {
        min = INF;
        u = -1;

        for(i = 0; i < n; i++)
        {
            if(!visited[i] && dist[i] < min)
            {
                min = dist[i];
                u = i;
            }
        }

        if(u == -1)
            break;

        visited[u] = 1;

        for(j = 0; j < n; j++)
        {
            if(!visited[j] && a[u][j] != INF &&
               dist[u] + a[u][j] < dist[j])
            {
                dist[j] = dist[u] + a[u][j];
            }
        }
    }

    printf("\nShortest distances:\n");

    for(i = 0; i < n; i++)
    {
        if(dist[i] == INF)
            printf("%d -> Unreachable\n", i);
        else
            printf("%d -> %d\n", i, dist[i]);
    }

    return 0;
}


/* ==================== 33. Prim's Algorithm ==================== */
/*
 * Description: Find the Minimum Spanning Tree (MST) of a connected, undirected, weighted graph.
 * Remember:
 * - Start from any vertex.
 * - Find the minimum edge connecting visited to unvisited vertices.
 * - Add the new vertex.
 * - Repeat until n-1 edges are selected.
 */

#include <stdio.h>

#define INF 9999

int main()
{
    int a[20][20], visited[20] = {0};
    int n, i, j, edges = 0;
    int min, u = -1, v = -1;
    int cost = 0;

    printf("Enter number of vertices: ");
    scanf("%d", &n);

    printf("Enter weighted adjacency matrix:\n");

    for(i = 0; i < n; i++)
    {
        for(j = 0; j < n; j++)
        {
            scanf("%d", &a[i][j]);

            if(i != j && a[i][j] == 0)
                a[i][j] = INF;
        }
    }

    visited[0] = 1;

    printf("MST Edges:\n");

    while(edges < n - 1)
    {
        min = INF;
        u = -1;
        v = -1;

        for(i = 0; i < n; i++)
        {
            if(visited[i])
            {
                for(j = 0; j < n; j++)
                {
                    if(!visited[j] && a[i][j] < min)
                    {
                        min = a[i][j];
                        u = i;
                        v = j;
                    }
                }
            }
        }

        if(u == -1)
        {
            printf("Graph is disconnected");
            return 0;
        }

        printf("%d - %d = %d\n", u, v, min);

        cost += min;
        visited[v] = 1;
        edges++;
    }

    printf("Minimum Cost = %d", cost);

    return 0;
}


/* ==================== 34. Kruskal's Algorithm ==================== */
/*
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
