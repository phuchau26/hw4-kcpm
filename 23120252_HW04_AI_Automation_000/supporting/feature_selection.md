# HW04 feature selection

HW04 section 5 requires automation of the same three web features selected in HW02. The selected features are already confirmed; this initialization does not choose or replace them.

| Pool | HW04 scope ID | Feature | Platform | Primary source | Secondary source |
|---|---|---|---|---|---|
| A | `A-FR03` | Forgot/reset password, two steps | Web | `HW2/23120252_HW02_AI_DomainTesting_084/supporting/scope.md`, section 2 and 3.1 | `HW2/23120252_HW02_AI_DomainTesting_084/README.md` |
| B | `B-FR09` | Discount coupon | Web checkout | `HW2/23120252_HW02_AI_DomainTesting_084/supporting/scope.md`, section 2 and 3.2 | `HW2/23120252_HW02_AI_DomainTesting_084/README.md` |
| C | `C-FR14` | Category management | Admin Web | `HW2/23120252_HW02_AI_DomainTesting_084/supporting/scope.md`, section 2 and 3.3 | `HW2/23120252_HW02_AI_DomainTesting_084/README.md` |

The HW02 mobile scope `D-M09` is not carried over because HW04 explicitly excludes Pool D and targets the web frontend.

## Scope cautions carried forward

- `A-FR03` includes the two-step reset flow, OTP, password policy, confirmation matching, and email/OTP dependency.
- `B-FR09` covers coupon application in web checkout, validity, thresholds, identity, usage limits, and discount/final amount rules; Admin coupon CRUD is outside this scope.
- `C-FR14` covers Admin access plus category view/add/delete. HW02 explicitly says not to infer Update behavior without an authoritative requirement.
