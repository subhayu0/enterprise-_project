import { z } from 'zod';
import { 
  products, retailers, orders, orderItems, deliveries, inventory, routes 
} from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  products: {
    list: {
      method: 'GET' as const,
      path: '/api/products',
      responses: {
        200: z.array(z.custom<typeof products.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/products/:id',
      responses: {
        200: z.custom<typeof products.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
  retailers: {
    list: {
      method: 'GET' as const,
      path: '/api/retailers',
      responses: {
        200: z.array(z.custom<typeof retailers.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/retailers/:id',
      responses: {
        200: z.custom<typeof retailers.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
  orders: {
    list: {
      method: 'GET' as const,
      path: '/api/orders',
      responses: {
        200: z.array(z.custom<typeof orders.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/orders/:id',
      responses: {
        200: z.custom<typeof orders.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    getItems: {
      method: 'GET' as const,
      path: '/api/orders/:id/items',
      responses: {
        200: z.array(z.custom<typeof orderItems.$inferSelect>()),
      },
    }
  },
  deliveries: {
    list: {
      method: 'GET' as const,
      path: '/api/deliveries',
      responses: {
        200: z.array(z.custom<typeof deliveries.$inferSelect>()),
      },
    },
  },
  inventory: {
    list: {
      method: 'GET' as const,
      path: '/api/inventory',
      responses: {
        200: z.array(z.custom<typeof inventory.$inferSelect>()),
      },
    },
  },
  routes: {
    list: {
      method: 'GET' as const,
      path: '/api/routes',
      responses: {
        200: z.array(z.custom<typeof routes.$inferSelect>()),
      },
    },
  },
  stats: {
    summary: {
      method: 'GET' as const,
      path: '/api/stats/summary',
      responses: {
        200: z.object({
          totalRevenue: z.number(),
          totalOrders: z.number(),
          activeRetailers: z.number(),
          onTimeDeliveryRate: z.number(),
          bestRoute: z.any().optional(),
          worstRoute: z.any().optional(),
          routeMetrics: z.array(z.any()),
          revenueByRoute: z.array(z.object({
            route: z.string(),
            revenue: z.number(),
          })).optional(),
        }),
      },
    },
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
