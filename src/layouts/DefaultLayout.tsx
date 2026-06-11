"use client";

const DefaultLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      {/* app shell */}
      <div className="flex flex-col bg-background text-foreground">
        <main>{children}</main>
      </div>
    </>
  );
};

export default DefaultLayout;
