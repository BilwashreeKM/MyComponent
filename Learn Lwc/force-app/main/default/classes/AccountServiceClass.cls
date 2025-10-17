public with sharing class AccountServiceClass {

    @AuraEnabled
    public static Id createAccount(String accName, String phone, String industry) {
        Account acc = new Account(
            Name = accName,
            Phone = phone,
            Industry = industry
        );
        insert acc;
        return acc.Id;
    }

    @AuraEnabled(cacheable=true)
    public static List<Account> getAccounts() {
        return [SELECT Id, Name, Phone, Industry FROM Account ORDER BY CreatedDate DESC LIMIT 20];
    }

    // ✅ FIXED: must accept a List<Account>
    @AuraEnabled
    public static void updateAccounts(List<Account> accountsToUpdate) {
        if (accountsToUpdate != null && !accountsToUpdate.isEmpty()) {
            update accountsToUpdate;
        }
    }

    @AuraEnabled
    public static void deleteAccount(Id accId) {
        delete [SELECT Id FROM Account WHERE Id = :accId];
    }
}
