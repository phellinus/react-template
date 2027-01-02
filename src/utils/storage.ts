/** 提供浏览器本地存储的常用操作 */
const storage = {
    /**
     * 读取本地存储中的原始字符串
     * @param key 存储键
     * @returns 原始字符串，键不存在时返回 null
     * @throws 浏览器禁止访问存储时抛出异常
     */
    get(key: string): string | null {
        return localStorage.getItem(key)
    },
    /**
     * 将值序列化为 JSON 并写入本地存储
     * @param key 存储键
     * @param value 待存储的值
     * @returns 无返回值
     * @throws 序列化失败或浏览器禁止写入时抛出异常
     */
    set(key: string, value: unknown): void {
        localStorage.setItem(key, JSON.stringify(value))
    },
    /**
     * 删除指定的本地存储记录
     * @param key 存储键
     * @returns 无返回值
     * @throws 浏览器禁止访问存储时抛出异常
     */
    remove(key: string): void {
        localStorage.removeItem(key)
    },
    /**
     * 清空当前源的本地存储
     * @returns 无返回值
     * @throws 浏览器禁止访问存储时抛出异常
     */
    clear(): void {
        localStorage.clear()
    },
}

export default storage
