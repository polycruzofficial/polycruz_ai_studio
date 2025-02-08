import CollectionProfile from "components/latest/collectionProfile/CollectionProfile";
import Footer from "components/latest/footer/Footer";
import Layout from "components/ui/Layout";
import React from "react";

const categories = [
  "Overview",
  "Items",
  "AI Valuation",
  "Standout",
  "Activity",
];
const CollectionsItem = () => {
  return (
    <Layout>
      <div className="bg-light-black-light dark:bg-dark-black-light h-auto pb-6">
        <CollectionProfile categories={categories} />
      </div>
    </Layout>
  );
};

export default CollectionsItem;
