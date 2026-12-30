
import axios from 'axios';

const axiosConfig = async (method, url, data, headers) => {

    const config = {
        method,
        url,
        data,
        headers: headers || {}
    };

    return await axios(config);

};

export default axiosConfig;
