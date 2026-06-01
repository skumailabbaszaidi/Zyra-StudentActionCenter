/* eslint-disable no-param-reassign */
import { Schema, Document, Model } from 'mongoose';

export interface QueryResult {
  results: Document[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}

export interface PaginateOptions {
  sortBy?: string;
  populate?: string | any;
  limit?: number;
  page?: number;
  forcedSkip?: number;
  offset?: any;
}

const paginate = (schema: Schema) => {
  /**
   * Query for documents with pagination
   * @param {Object} [filter] - Mongo filter
   * @param {Object} [options] - Query options
   * @returns {Promise<QueryResult>}
   */
  schema.statics.paginate = async function (filter: Record<string, any>, options: PaginateOptions): Promise<QueryResult | Document[]> {
    let sort = '';
    if (options.sortBy) {
      const sortingCriteria: string[] = [];
      options.sortBy.split(',').forEach((sortOption) => {
        const [key, order] = sortOption.split(':');
        sortingCriteria.push((order === 'desc' ? '-' : '') + key);
      });
      sort = sortingCriteria.join(' ');
    } else {
      sort = '-_id';
    }

    let limit = Math.max(Number(options.limit) || 0, 0) || 10;
    const page = Math.max(Number(options.page) || 0, 1);

    let skip: number;
    const forcedSkip = Math.max(options.forcedSkip || 0, 0);

    if (forcedSkip > 0) {
      if (page === 1) {
        skip = 0;
        limit = Math.max(limit - forcedSkip, 0);
      } else {
        skip = Math.max((page - 1) * limit - forcedSkip, 0);
      }
    } else {
      skip = (page - 1) * limit;
    }

    let docsPromise: any = options.offset
      ? this.find({ ...options.offset, ...filter })
          .sort(sort)
          .limit(limit)
      : this.find(filter).sort(sort).skip(skip).limit(limit);

    if (options.populate) {
      if (typeof options.populate === 'object') {
        docsPromise = docsPromise.populate(options.populate);
      } else {
        options.populate.split(',').forEach((populateOption: string) => {
          docsPromise = docsPromise.populate(
            populateOption
              .split('.')
              .reverse()
              .reduce((a: any, b: string) => ({ path: b, populate: a }), undefined as any)
          );
        });
      }
    }

    const results = await docsPromise.exec();

    if (options.offset) {
      return results;
    } else {
      const countPromise = this.countDocuments(filter).exec();
      const totalResults = await countPromise;
      const totalPages = Math.ceil(totalResults / limit);
      return {
        results,
        page,
        limit,
        totalPages,
        totalResults,
      };
    }
  };
};

export default paginate;
