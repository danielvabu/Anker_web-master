"use client";
import React, { useState } from 'react';
import { FiDownload, FiImage, FiFile, FiLoader } from 'react-icons/fi';

interface AttachmentInfo {
  name: string;
  extension: string;
  isImage: boolean;
  ownerType: string;
  ownerGUID: string;
  identifier: string;
}

interface AttachmentsDisplayProps {
  attachments: AttachmentInfo[] | null;
  loading: boolean;
  onDownload?: (attachment: AttachmentInfo) => void;
}

const AttachmentsDisplay: React.FC<AttachmentsDisplayProps> = ({ 
  attachments, 
  loading, 
  onDownload 
}) => {
  const [downloadingIds, setDownloadingIds] = useState<Set<string>>(new Set());

  const handleDownload = async (attachment: AttachmentInfo) => {
    if (!onDownload) return;
    
    const downloadId = attachment.identifier;
    setDownloadingIds(prev => new Set(prev).add(downloadId));
    
    try {
      await onDownload(attachment);
    } finally {
      setDownloadingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(downloadId);
        return newSet;
      });
    }
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
          <FiFile className="mr-2" />
          Documents and Attachments
        </h2>
        <div className="flex items-center justify-center py-4">
          <FiLoader className="animate-spin h-5 w-5 text-blue-600 mr-2" />
          <span className="text-gray-600 dark:text-gray-400">Loading documents...</span>
        </div>
      </div>
    );
  }

  if (!attachments || attachments.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
          <FiFile className="mr-2" />
          Documents and Attachments
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-center py-4">
          No attached documents available
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
        <FiFile className="mr-2" />
        Documents and Attachments ({attachments.length})
      </h2>
      
      <div className="grid gap-3">
        {attachments.map((attachment, index) => {
          const isDownloading = downloadingIds.has(attachment.identifier);
          
          return (
            <div
              key={`${attachment.identifier}-${index}`}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600"
            >
              <div className="flex items-center flex-1 min-w-0">
                {attachment.isImage ? (
                  <FiImage className="h-5 w-5 text-green-600 dark:text-green-400 mr-3 flex-shrink-0" />
                ) : (
                  <FiFile className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-3 flex-shrink-0" />
                )}
                
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                    {attachment.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {attachment.extension.toUpperCase()} • {attachment.ownerType}
                  </p>
                </div>
              </div>
              
              {onDownload && (
                <button
                  onClick={() => handleDownload(attachment)}
                  disabled={isDownloading}
                  className={`ml-3 inline-flex items-center px-3 py-1 border shadow-sm text-xs font-medium rounded focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors ${
                    isDownloading
                      ? 'border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 cursor-not-allowed'
                      : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
                >
                  {isDownloading ? (
                    <>
                      <FiLoader className="animate-spin h-3 w-3 mr-1" />
                      Downloading...
                    </>
                  ) : (
                    <>
                      <FiDownload className="h-3 w-3 mr-1" />
                      Download
                    </>
                  )}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AttachmentsDisplay;