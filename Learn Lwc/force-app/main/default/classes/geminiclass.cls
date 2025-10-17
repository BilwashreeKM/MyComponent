public class geminiclass {

    

   

    @AuraEnabled
    public static String makeRequest(String inputFromUser) {
        Http http = new Http();
        HttpRequest req = new HttpRequest();
        req.setEndpoint('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyBq-q5vBUjgZDj-0rTqcgHtOkSwEA_Nl_k');
        req.setMethod('POST');
        req.setTimeout(120000); 

        req.setHeader('Content-Type', 'application/json');
        req.setBody(getRequestBodyForGeminiRequest(inputFromUser));

        HTTPResponse res = http.send(req);
         if (res.getStatusCode() == 200) {
            Map<String, Object> responseMap = (Map<String, Object>) JSON.deserializeUntyped(res.getBody());

            if (responseMap.containsKey('candidates')) {
                List<Object> candidates = (List<Object>) responseMap.get('candidates');

                if (!candidates.isEmpty()) {
                    Map<String, Object> firstCandidate = (Map<String, Object>) candidates[0];

                    if (firstCandidate.containsKey('content')) {
                        Map<String, Object> content = (Map<String, Object>) firstCandidate.get('content');

                        if (content.containsKey('parts')) {
                            List<Object> parts = (List<Object>) content.get('parts');

                            if (!parts.isEmpty()) {
                                Map<String, Object> firstPart = (Map<String, Object>) parts[0];
                                String text = (String) firstPart.get('text');
                                return text;
                            }
                        }
                    }
                }
            }
            return ' No text found in response.';
        } else {
            return ' Error: ' + res.getStatus() + ' - ' + res.getBody();
        }
    }

    private static String getRequestBodyForGeminiRequest(String inputFromUser) {
        Map<String, Object> finalBody = new Map<String, Object>();
        finalBody.put('contents', new List<Map<String, Object>>());

       
        Map<String, Object> partsObject = new Map<String, Object>{ 'text' => inputFromUser };
        List<Map<String, Object>> partsList = new List<Map<String, Object>>{ partsObject };

        Map<String, Object> contentsListObject = new Map<String, Object>{ 'parts' => partsList };
        ((List<Map<String, Object>>)finalBody.get('contents')).add(contentsListObject);

        return JSON.serialize(finalBody);
    }
}