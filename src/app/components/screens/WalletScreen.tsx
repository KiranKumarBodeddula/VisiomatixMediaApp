import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, CreditCard, Wallet, Plus, ArrowUpRight, ArrowDownRight } from "lucide-react";

const transactions = [
  {
    type: "debit",
    title: "Web Development Course",
    date: "Apr 10, 2026",
    amount: "$99",
  },
  {
    type: "credit",
    title: "Referral Bonus",
    date: "Apr 8, 2026",
    amount: "$20",
  },
  {
    type: "debit",
    title: "Graphic Design Course",
    date: "Apr 5, 2026",
    amount: "$79",
  },
];

const plans = [
  {
    name: "Monthly Plan",
    price: "$29",
    period: "/month",
    features: ["Access to all courses", "Live classes", "Certificates", "Community access"],
  },
  {
    name: "Annual Plan",
    price: "$199",
    period: "/year",
    features: [
      "All Monthly features",
      "Priority support",
      "1-on-1 mentorship",
      "Job placement help",
    ],
    popular: true,
  },
];

export function WalletScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-10 bg-card border-b border-border/50 backdrop-blur-xl px-6 py-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/app/profile")}
            className="w-10 h-10 bg-secondary/50 rounded-xl flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-semibold">Wallet</h1>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-primary to-accent rounded-2xl p-6 text-white"
        >
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-white/80 text-sm mb-2">Total Balance</p>
              <h2 className="text-4xl font-bold">$450</h2>
            </div>
            <Wallet className="w-10 h-10 text-white/60" />
          </div>
          <button className="w-full bg-white text-primary py-3 rounded-xl font-medium shadow-lg flex items-center justify-center gap-2">
            <Plus className="w-5 h-5" />
            Add Money
          </button>
        </motion.div>

        <div>
          <h3 className="font-semibold text-foreground mb-3">Payment Methods</h3>
          <div className="space-y-3">
            <div className="bg-card border border-border/50 rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-medium text-sm">•••• •••• •••• 4242</p>
                  <p className="text-xs text-muted-foreground">Expires 12/26</p>
                </div>
              </div>
              <span className="text-xs text-primary font-medium">Default</span>
            </div>

            <button className="w-full bg-secondary/50 border border-dashed border-border rounded-xl p-4 flex items-center justify-center gap-2 text-foreground font-medium">
              <Plus className="w-5 h-5" />
              Add Payment Method
            </button>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-foreground mb-3">Membership Plans</h3>
          <div className="space-y-3">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`bg-card rounded-2xl p-5 border ${
                  plan.popular
                    ? "border-primary shadow-lg shadow-primary/10"
                    : "border-border/50"
                } relative`}
              >
                {plan.popular && (
                  <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-primary text-white px-3 py-1 rounded-full text-xs font-medium">
                    Most Popular
                  </div>
                )}
                <div className="flex items-end gap-1 mb-4">
                  <h3 className="text-3xl font-bold text-foreground">{plan.price}</h3>
                  <span className="text-muted-foreground text-sm mb-1">{plan.period}</span>
                </div>
                <h4 className="font-semibold text-foreground mb-3">{plan.name}</h4>
                <ul className="space-y-2 mb-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-xl font-medium ${
                    plan.popular
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-foreground"
                  }`}
                >
                  Subscribe
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-foreground mb-3">Transaction History</h3>
          <div className="space-y-2">
            {transactions.map((transaction, index) => (
              <div
                key={index}
                className="bg-card border border-border/50 rounded-xl p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      transaction.type === "debit"
                        ? "bg-red-500/10"
                        : "bg-green-500/10"
                    }`}
                  >
                    {transaction.type === "debit" ? (
                      <ArrowUpRight className="w-5 h-5 text-red-500" />
                    ) : (
                      <ArrowDownRight className="w-5 h-5 text-green-500" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-sm text-foreground">{transaction.title}</p>
                    <p className="text-xs text-muted-foreground">{transaction.date}</p>
                  </div>
                </div>
                <span
                  className={`font-semibold ${
                    transaction.type === "debit" ? "text-red-500" : "text-green-500"
                  }`}
                >
                  {transaction.type === "debit" ? "-" : "+"}
                  {transaction.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
