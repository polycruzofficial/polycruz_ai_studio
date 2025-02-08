import AssetProfile from "components/latest/AssetProfile/AssetProfile";
import Footer from "components/latest/footer/Footer";
import Layout from "components/ui/Layout";
import React from "react";

const CollectionAssets = () => {
  return (
    <Layout>
      <div className="bg-light-black-light dark:bg-dark-black-light h-auto pb-6">
        <AssetProfile />
      </div>
    </Layout>
  );
};

export default CollectionAssets;
