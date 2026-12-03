import type { FinanceType } from "./finance";

export const financeGuides: Record<FinanceType["short"], { endOfAgreement: string; consider: string }> = {
  HP: {
    endOfAgreement:
      "Once all payments under the agreement have been made, the bike belongs to you. A straightforward finance option if you plan to ride the same bike for a while.",
    consider:
      "Your repayments cover the bike's full cost so can be higher than PCP over a comparable term. Be sure to check the APR and total amount payable, not just the monthly figure.",
  },
  PCP: {
    endOfAgreement:
      "You can pay the optional final payment to keep the bike, return it subject to the agreement's conditions, or explore part-exchanging it for your next bike.",
    consider:
      "If you want to own the bike, budget for the balloon payment as well as the monthly repayments. Keep mileage limits and condition requirements in mind to avoid extra costs especially if you plan to return the bike.",
  },
};

export const financeConsiderations = [
  {
    title: "Your monthly budget",
    body: "Burn rubber, not your budget. Choose a repayment that leaves room to insure, maintain, and run your bike. Our calculator provides a starting point, not a personalised offer.",
  },
  {
    title: "The whole cost",
    body: "Compare the APR and total amount payable as well as the monthly payment. A longer term can lower your monthly payment but usually means paying more interest overall.",
  },
  {
    title: "Your plans for the bike",
    body: "Think about how far you'll ride and whether you want to keep the bike for years to come or switch things up in a summer or two. The right agreement should suit the type of rider you are as well as your budget.",
  },
];
