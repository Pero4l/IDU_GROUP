import WalletPage from "@/app/components/Wallet/WalletPage";
import DashboardLayout from "@/app/components/Dashboard/DashboardLayout";

const page = () => {
  return (
    <WalletPage
      breadcrumbBase="/landlord/dashboard"
      walletBasePath="/landlord/wallet"
      pageTitle="Wallet"
      Layout={DashboardLayout}
    />
  );
};

export default page;
