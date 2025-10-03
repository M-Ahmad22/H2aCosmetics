import React from "react";
import { Dialog } from "@radix-ui/react-dialog";
import AdminOrdersView from "@/components/admin-view/AdminOrdersView";
import AdminOrderDetailsView from "@/components/admin-view/AdminOrderDetailsView";

const AdminOrders = () => {
  return (
    <div className="p-6">
      ORDERS
      <AdminOrdersView />
      <Dialog>
        <AdminOrderDetailsView />
      </Dialog>
    </div>
  );
};

export default AdminOrders;
