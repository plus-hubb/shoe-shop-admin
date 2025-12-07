import { createRouter, createWebHistory } from 'vue-router';
import MainLayout from '../layouts/MainLayout.vue';
import DashboardPage from '../pages/DashboardPage.vue';
import ProductsPage from '../pages/ProductsPage.vue';
import OrdersPage from '../pages/OrdersPage.vue';
import CustomersPage from '../pages/CustomersPage.vue';
import AnalyticsPage from '../pages/AnalyticsPage.vue';
import SettingsPage from '../pages/SettingsPage.vue';

const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', name: 'dashboard', component: DashboardPage },
      { path: 'products', name: 'products', component: ProductsPage },
      { path: 'orders', name: 'orders', component: OrdersPage },
      { path: 'customers', name: 'customers', component: CustomersPage },
      { path: 'analytics', name: 'analytics', component: AnalyticsPage },
      { path: 'settings', name: 'settings', component: SettingsPage }
    ]
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
