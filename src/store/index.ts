/*
 * @Author: zls 3292844045@qq.com
 * @Date: 2026-03-16 20:47:53
 * @LastEditors: zls 3292844045@qq.com
 * @LastEditTime: 2026-03-16 20:48:51
 * @FilePath: \admin-pro\src\store\index.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { createPinia } from 'pinia';
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate';
const pinia = createPinia();
// 使用pinia数据持久化插件
pinia.use(piniaPluginPersistedstate);
export default pinia;