module.exports = {
  // 服务端口
  port: process.env.PORT || 3000,
  
  // 租户配置
  tenant: {
    isolation: 'schema', // 租户隔离方式: schema/database/column
    defaultTenant: 'default'
  },
  
  // 数据库配置
  databases: {
    mysql: {
      host: process.env.MYSQL_HOST || 'localhost',
      port: process.env.MYSQL_PORT || 3306,
      user: process.env.MYSQL_USER || 'root',
      password: process.env.MYSQL_PASSWORD || '',
      database: process.env.MYSQL_DATABASE || 'data_sync'
    },
    postgresql: {
      host: process.env.POSTGRES_HOST || 'localhost',
      port: process.env.POSTGRES_PORT || 5432,
      user: process.env.POSTGRES_USER || 'postgres',
      password: process.env.POSTGRES_PASSWORD || '',
      database: process.env.POSTGRES_DATABASE || 'data_sync'
    },
    mongodb: {
      uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/data_sync'
    }
  },
  
  // 消息队列配置
  messageQueue: {
    type: 'rabbitmq',
    url: process.env.RABBITMQ_URL || 'amqp://localhost',
    exchange: 'data_sync_exchange',
    queue: 'data_sync_queue',
    routingKey: 'data.sync'
  },
  
  // Redis配置（用于缓存和锁）
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: process.env.REDIS_PORT || 6379,
    password: process.env.REDIS_PASSWORD || ''
  },
  
  // 同步配置
  sync: {
    delayThreshold: 500, // 同步延迟阈值（ms）
    batchSize: 100, // 批量处理大小
    retryAttempts: 3, // 重试次数
    retryDelay: 1000, // 重试延迟（ms）
    conflictResolution: 'last_write_wins', // 冲突解决策略: last_write_wins/merge/custom
    enableTransaction: true // 是否启用事务
  },
  
  // 日志配置
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    format: 'combined',
    filePath: process.env.LOG_FILE || 'logs/data-sync.log'
  },
  
  // 安全配置
  security: {
    apiKey: process.env.API_KEY || 'data-sync-secret-key',
    jwtSecret: process.env.JWT_SECRET || 'data-sync-jwt-secret',
    rateLimit: {
      windowMs: 15 * 60 * 1000, // 15分钟
      max: 1000 // 限制15分钟内最多1000个请求
    }
  }
};
