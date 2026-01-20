import React from "react";


const TermOfService = () => {
    return (
        <div className="tos-page">
            <div className="tos-container">
                <h2 className="tos-title">Terms of Service 📄</h2>
                
                <p className="tos-text">
                    Welcome to Les Cook! By using our application, you agree to the following terms and conditions. Please read them carefully.
                </p>

                <p className="tos-text">
                    1. You may use Les Cook for personal, non-commercial purposes only.<br/>
                    2. You agree not to misuse the app or access it using unauthorized means.<br/>
                    3. Les Cook is not responsible for any inaccuracies in the content provided.<br/>
                    4. We reserve the right to modify these terms at any time.
                </p>

                <p className="tos-text">
                    For any questions regarding our Terms of Service, please contact us at support@lescook.com.
                </p>
            </div>
        </div>
    );
};

export default TermOfService;
