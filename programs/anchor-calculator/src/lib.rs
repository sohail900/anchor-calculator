use anchor_lang::prelude::*;

declare_id!("898TaC17nQKSXVhvZC9ge1aHDamPU4dxmRKC8ZBCGJ33");

#[program]
pub mod anchor_calculator {
    use super::*;
    // initilizer instruction
    pub fn initilizer(ctx: Context<Initilizer>) -> Result<()> {
        ctx.accounts.new_account.count = 1;
        Ok(())
    }
    // add insruction
    pub fn add(ctx: Context<Add>, value: u32) -> Result<()> {
        ctx.accounts.new_account.count += value;
        Ok(())
    }
    // double instruction
    pub fn double(ctx: Context<Double>, value: u32) -> Result<()> {
        ctx.accounts.new_account.count *= value;
        Ok(())
    }
    // minus instruction
    pub fn minus(ctx: Context<Minus>, value: u32) -> Result<()> {
        ctx.accounts.new_account.count -= value;
        Ok(())
    }
    // divide instruction
    pub fn divide(ctx: Context<Divide>, value: u32) -> Result<()> {
        ctx.accounts.new_account.count /= value;
        Ok(())
    }
}

#[account]
pub struct AccountData {
    count: u32,
}

// accounts
#[derive(Accounts)]
pub struct Initilizer<'a> {
    #[account(init,payer=signer,space=8+4)]
    pub new_account: Account<'a, AccountData>,
    #[account(mut)]
    pub signer: Signer<'a>,
    pub system_program: Program<'a, System>,
}
#[derive(Accounts)]
pub struct Add<'a> {
    #[account(mut)]
    pub new_account: Account<'a, AccountData>,
    pub signer: Signer<'a>,
}
#[derive(Accounts)]
pub struct Double<'a> {
    #[account(mut)]
    pub new_account: Account<'a, AccountData>,
    pub signer: Signer<'a>,
}
#[derive(Accounts)]
pub struct Minus<'a> {
    #[account(mut)]
    pub new_account: Account<'a, AccountData>,
    pub signer: Signer<'a>,
}
#[derive(Accounts)]
pub struct Divide<'a> {
    #[account(mut)]
    pub new_account: Account<'a, AccountData>,
    pub signer: Signer<'a>,
}
